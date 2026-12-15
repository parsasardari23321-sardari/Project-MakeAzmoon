from django.contrib import admin
from .models import UserProfile


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'phone', 'role', 'is_approved')
    list_filter = ('role', 'is_approved')
    search_fields = ('phone', 'user__username')

# Register your models here.
