from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import (
    AdminReport,
    Favorite,
    Notification,
    PickupSchedule,
    Profile,
    Rating,
    Request,
    ScrapItem,
)
from .permissions import (
    IsAdmin,
    IsAuthenticated,
    IsBuyer,
    IsFavoriteBuyer,
    IsNotificationOwner,
    IsPickupScheduleOwner,
    IsRatingBuyer,
    IsRequestBuyerOrScrapSeller,
    IsScrapItemSeller,
    IsSeller,
)
from .serializers import (
    AdminReportSerializer,
    FavoriteSerializer,
    NotificationSerializer,
    PickupScheduleSerializer,
    ProfileSerializer,
    RatingSerializer,
    RequestSerializer,
    ScrapItemSerializer,
    UserSerializer,
)


class ProfileViewSet(viewsets.ModelViewSet):
    """ViewSet for managing user profiles."""

    queryset = Profile.objects.select_related("user").all()
    serializer_class = ProfileSerializer
    permission_classes = [IsAuthenticated]
    filterset_fields = ["city", "region", "country", "is_verified"]
    search_fields = ["user__email", "city", "region"]
    ordering_fields = ["created_at", "updated_at"]
    ordering = ["-created_at"]

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [IsAuthenticated()]
        return [IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=False, methods=["get", "put", "patch"], url_path="me")
    def me(self, request):
        """Retrieve or update the current user's profile."""
        profile = Profile.objects.filter(user=request.user).first()
        if not profile:
            return Response(
                {"detail": "Profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )
        if request.method == "GET":
            serializer = self.get_serializer(profile)
            return Response(serializer.data)
        serializer = self.get_serializer(profile, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class ScrapItemViewSet(viewsets.ModelViewSet):
    """ViewSet for managing scrap items with search, filter, and ordering."""

    queryset = ScrapItem.objects.select_related("seller").all()
    serializer_class = ScrapItemSerializer
    permission_classes = [IsAuthenticated]
    filterset_fields = ["category", "availability_status", "condition", "seller"]
    search_fields = ["title", "category", "location_name", "seller__email"]
    ordering_fields = ["posted_date", "price", "quantity", "created_at"]
    ordering = ["-posted_date"]

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [IsAuthenticated()]
        if self.action in ["create"]:
            return [IsAuthenticated(), IsSeller()]
        if self.action in ["update", "partial_update", "destroy"]:
            return [IsAuthenticated(), IsScrapItemSeller()]
        return [IsAuthenticated()]

    def get_queryset(self):
        qs = super().get_queryset()
        region = self.request.query_params.get("region")
        city = self.request.query_params.get("city")
        if region:
            qs = qs.filter(location_name__icontains=region)
        if city:
            qs = qs.filter(location_name__icontains=city)
        return qs

    def perform_create(self, serializer):
        serializer.save(seller=self.request.user)

    def create(self, request, *args, **kwargs):
        print("\n========== SCRAP CREATE DEBUG ==========")
        print("request.data:", request.data)
        print("request.FILES:", request.FILES)
        print("user:", request.user, "| role:", getattr(request.user, 'role', 'N/A'))
        print("auth header:", request.headers.get('Authorization', 'MISSING'))

        serializer = self.get_serializer(data=request.data)
        if not serializer.is_valid():
            print("VALIDATION ERRORS:", serializer.errors)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        print("validated_data:", serializer.validated_data)
        try:
            self.perform_create(serializer)
            print("Scrap saved successfully:", serializer.data.get('id'))
        except Exception as e:
            print("DB SAVE ERROR:", str(e))
            return Response({"detail": f"Save failed: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        headers = self.get_success_headers(serializer.data)
        print("========== END DEBUG ==========\n")
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)


class RequestViewSet(viewsets.ModelViewSet):
    """ViewSet for managing scrap item requests."""

    queryset = Request.objects.select_related("buyer", "scrap", "scrap__seller").all()
    serializer_class = RequestSerializer
    permission_classes = [IsAuthenticated]
    filterset_fields = ["status", "buyer", "scrap"]
    search_fields = ["buyer__email", "scrap__title", "message"]
    ordering_fields = ["request_date", "created_at"]
    ordering = ["-request_date"]

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [IsAuthenticated()]
        if self.action in ["create"]:
            return [IsAuthenticated(), IsBuyer()]
        if self.action in ["update", "partial_update", "destroy"]:
            return [IsAuthenticated(), IsRequestBuyerOrScrapSeller()]
        return [IsAuthenticated()]

    def get_queryset(self):
        user = self.request.user
        if hasattr(user, 'role'):
            if user.role == "Seller":
                return Request.objects.filter(seller=user).select_related("buyer", "scrap")
            elif user.role == "Buyer":
                return Request.objects.filter(buyer=user).select_related("seller", "scrap")
        return Request.objects.all().select_related("buyer", "scrap", "seller")

    def perform_create(self, serializer):
        scrap = serializer.validated_data.get('scrap')
        serializer.save(buyer=self.request.user, seller=scrap.seller)

    @action(detail=True, methods=["put", "post"], url_path="approve")
    def approve(self, request, pk=None):
        """Approve a request (seller action)."""
        req = self.get_object()
        if req.seller != request.user:
            return Response(
                {"detail": "Only the scrap seller can approve this request."},
                status=status.HTTP_403_FORBIDDEN,
            )
        from django.utils import timezone
        req.status = Request.Status.APPROVED
        req.approved_at = timezone.now()
        req.save()
        Notification.objects.create(
            user=req.buyer,
            request=req,
            title="Request Approved",
            message=f"Your request for purchasing {req.scrap.title} has been approved.\n\nPlease complete payment within 24 hours.\n\nIf payment is not completed within this period, the scrap will be removed from your pending orders.",
            notification_type="status_update",
        )
        return Response({"detail": "Request approved.", "status": req.status})

    @action(detail=True, methods=["put", "post"], url_path="reject")
    def reject(self, request, pk=None):
        """Reject a request (seller action)."""
        req = self.get_object()
        if req.seller != request.user:
            return Response(
                {"detail": "Only the scrap seller can reject this request."},
                status=status.HTTP_403_FORBIDDEN,
            )
        req.status = Request.Status.REJECTED
        req.save()
        Notification.objects.create(
            user=req.buyer,
            request=req,
            title="Request Rejected",
            message=f"Your request for this scrap has been rejected by the seller.",
            notification_type="status_update",
        )
        return Response({"detail": "Request rejected.", "status": req.status})

    @action(detail=True, methods=["post"], url_path="complete")
    def complete(self, request, pk=None):
        """Mark a request as completed (seller action)."""
        req = self.get_object()
        if req.scrap.seller != request.user:
            return Response(
                {"detail": "Only the scrap seller can complete this request."},
                status=status.HTTP_403_FORBIDDEN,
            )
        req.status = Request.Status.COMPLETED
        req.save()
        Notification.objects.create(
            user=req.buyer,
            request=req,
            title="Request Completed",
            message=f"Your request for '{req.scrap.title}' has been marked as completed.",
            notification_type="status_update",
        )
        return Response({"detail": "Request completed.", "status": req.status})


class NotificationViewSet(viewsets.ModelViewSet):
    """ViewSet for managing user notifications."""

    queryset = Notification.objects.select_related("user", "request").all()
    serializer_class = NotificationSerializer
    permission_classes = [IsAuthenticated, IsNotificationOwner]
    filterset_fields = ["notification_type", "is_read"]
    search_fields = ["title", "message"]
    ordering_fields = ["created_at"]
    ordering = ["-created_at"]

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user).select_related("user", "request")

    @action(detail=True, methods=["post"], url_path="mark-read")
    def mark_read(self, request, pk=None):
        """Mark a single notification as read."""
        notification = self.get_object()
        notification.is_read = True
        notification.save()
        return Response({"detail": "Notification marked as read."})

    @action(detail=False, methods=["post"], url_path="mark-all-read")
    def mark_all_read(self, request):
        """Mark all unread notifications as read."""
        count = Notification.objects.filter(user=request.user, is_read=False).update(is_read=True)
        return Response({"detail": f"{count} notification(s) marked as read."})


class FavoriteViewSet(viewsets.ModelViewSet):
    """ViewSet for managing user favorites."""

    queryset = Favorite.objects.select_related("buyer", "scrap", "scrap__seller").all()
    serializer_class = FavoriteSerializer
    permission_classes = [IsAuthenticated, IsFavoriteBuyer]
    filterset_fields = ["buyer", "scrap"]
    search_fields = ["scrap__title", "scrap__category"]
    ordering_fields = ["created_at"]
    ordering = ["-created_at"]

    def get_queryset(self):
        return Favorite.objects.filter(buyer=self.request.user).select_related(
            "buyer", "scrap", "scrap__seller"
        )

    def perform_create(self, serializer):
        serializer.save(buyer=self.request.user)


class RatingViewSet(viewsets.ModelViewSet):
    """ViewSet for managing ratings."""

    queryset = Rating.objects.select_related("buyer", "seller", "scrap").all()
    serializer_class = RatingSerializer
    permission_classes = [IsAuthenticated, IsRatingBuyer]
    filterset_fields = ["buyer", "seller", "scrap", "rating"]
    search_fields = ["buyer__email", "seller__email", "review"]
    ordering_fields = ["rating", "created_at"]
    ordering = ["-created_at"]

    def get_queryset(self):
        qs = Rating.objects.all().select_related("buyer", "seller", "scrap")
        seller_id = self.request.query_params.get("seller")
        if seller_id:
            qs = qs.filter(seller_id=seller_id)
        return qs

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [IsAuthenticated()]
        return [IsAuthenticated(), IsRatingBuyer()]

    def perform_create(self, serializer):
        serializer.save(buyer=self.request.user)


class PickupScheduleViewSet(viewsets.ModelViewSet):
    """ViewSet for managing pickup schedules."""

    queryset = PickupSchedule.objects.select_related("scrap", "scrap__seller").all()
    serializer_class = PickupScheduleSerializer
    permission_classes = [IsAuthenticated, IsPickupScheduleOwner]
    filterset_fields = ["status", "scrap", "pickup_date"]
    search_fields = ["scrap__title", "pickup_address", "notes"]
    ordering_fields = ["pickup_date", "pickup_time", "created_at"]
    ordering = ["pickup_date", "pickup_time"]

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [IsAuthenticated()]
        return [IsAuthenticated(), IsPickupScheduleOwner()]

    @action(detail=True, methods=["post"], url_path="confirm")
    def confirm(self, request, pk=None):
        """Confirm a pickup schedule."""
        schedule = self.get_object()
        if schedule.scrap.seller != request.user:
            return Response(
                {"detail": "Only the scrap seller can confirm pickup."},
                status=status.HTTP_403_FORBIDDEN,
            )
        schedule.status = PickupSchedule.Status.CONFIRMED
        schedule.save()
        return Response({"detail": "Pickup confirmed.", "status": schedule.status})

    @action(detail=True, methods=["post"], url_path="complete")
    def complete(self, request, pk=None):
        """Mark a pickup schedule as completed."""
        schedule = self.get_object()
        if schedule.scrap.seller != request.user:
            return Response(
                {"detail": "Only the scrap seller can complete pickup."},
                status=status.HTTP_403_FORBIDDEN,
            )
        schedule.status = PickupSchedule.Status.COMPLETED
        schedule.save()
        return Response({"detail": "Pickup completed.", "status": schedule.status})


class AdminReportViewSet(viewsets.ModelViewSet):
    """ViewSet for managing admin reports."""

    queryset = AdminReport.objects.select_related("admin").all()
    serializer_class = AdminReportSerializer
    permission_classes = [IsAuthenticated, IsAdmin]
    filterset_fields = ["report_type"]
    search_fields = ["title", "description"]
    ordering_fields = ["generated_at"]
    ordering = ["-generated_at"]

    def perform_create(self, serializer):
        serializer.save(admin=self.request.user)
