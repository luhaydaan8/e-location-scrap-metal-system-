from rest_framework import permissions


class IsAuthenticated(permissions.BasePermission):
    """Allow access only to authenticated users."""

    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated


class IsSeller(permissions.BasePermission):
    """Allow access only to users with Seller role."""

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        return request.user.role == "Seller"


class IsBuyer(permissions.BasePermission):
    """Allow access only to users with Buyer role."""

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        return request.user.role == "Buyer"


class IsAdmin(permissions.BasePermission):
    """Allow access only to Admin users or Django staff/superusers."""

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        if request.user.is_staff or request.user.is_superuser:
            return True
        return request.user.role == "Admin"


class IsOwnerOrReadOnly(permissions.BasePermission):
    """Allow only the object owner to edit; others may read."""

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        if hasattr(obj, "user"):
            return obj.user == request.user
        if hasattr(obj, "buyer"):
            return obj.buyer == request.user
        if hasattr(obj, "seller"):
            return obj.seller == request.user
        if hasattr(obj, "admin"):
            return obj.admin == request.user
        return False


class IsScrapItemSeller(permissions.BasePermission):
    """Allow only the seller who owns the scrap item to modify it."""

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.seller == request.user


class IsRequestBuyerOrScrapSeller(permissions.BasePermission):
    """Allow the buyer who made the request or the scrap seller to modify it."""

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        if obj.buyer == request.user:
            return True
        if hasattr(obj.scrap, "seller"):
            return obj.scrap.seller == request.user
        return False


class IsFavoriteBuyer(permissions.BasePermission):
    """Allow only the buyer who owns the favorite to modify it."""

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.buyer == request.user


class IsRatingBuyer(permissions.BasePermission):
    """Allow only the buyer who gave the rating to modify it."""

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.buyer == request.user


class IsPickupScheduleOwner(permissions.BasePermission):
    """Allow only the scrap seller or request buyer to manage pickup schedules."""

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.scrap.seller == request.user


class IsNotificationOwner(permissions.BasePermission):
    """Allow only the notification recipient to manage it."""

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.user == request.user
