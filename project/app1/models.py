from django.db import models
from django.contrib.auth.models import User


class UserProfile(models.Model):

    ROLE_CHOICES = [
        ('teacher', 'معلم'),
        ('manager', 'مدیر مدرسه'),
        ('student', 'دانش‌آموز'),
    ]

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='profile'
    )

    phone = models.CharField(
        max_length=11,
        unique=True,
        verbose_name='شماره همراه'
    )

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        verbose_name='نقش کاربر'
    )
    is_approved = models.BooleanField(
    default=True,
    verbose_name='تأیید حساب کاربری'
)

    def str(self):
        return f"{self.phone} - {self.get_role_display()}"
    
# Create your models here.
