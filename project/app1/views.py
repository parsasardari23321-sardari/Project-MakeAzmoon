from django.views.decorators.csrf import ensure_csrf_cookie
import json
import re

from django.shortcuts import render
from django.http import JsonResponse
from django.contrib.auth import authenticate, login
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.views.decorators.http import require_POST

from .models import UserProfile
# Create your views here.

def features_view(request):
    return render(request, 'features.html')

def how_it_works_view(request):
    return render(request, 'how-it-works.html')

def pricing_view(request):
    return render(request, 'pricing.html')

@ensure_csrf_cookie
def auth_view(request):
    return render(request, 'auth.html')


def normalize_phone(phone):
    translation = str.maketrans(
        '۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩',
        '01234567890123456789'
    )
    return phone.translate(translation).strip()


@require_POST
def auth_api(request):
    try:
        data = json.loads(request.body)
    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse({
            'success': False,
            'message': 'اطلاعات ارسال‌شده معتبر نیست.'
        }, status=400)

    mode = data.get('mode')
    phone = normalize_phone(data.get('phone', ''))
    password = data.get('password', '')
    role = data.get('role', '')

    if not re.fullmatch(r'09\d{9}', phone):
        return JsonResponse({
            'success': False,
            'message': 'شماره همراه باید ۱۱ رقم و با ۰۹ شروع شود.'
        }, status=400)

    if not password:
        return JsonResponse({
            'success': False,
            'message': 'رمز عبور را وارد کنید.'
        }, status=400)
    roles = {
        'معلم': 'teacher',
        'مدیر مدرسه': 'manager',
        'دانش‌آموز': 'student',
    }

    if role not in roles:
        return JsonResponse({
            'success': False,
            'message': 'نقش انتخاب‌شده معتبر نیست.'
        }, status=400)

    selected_role = roles[role]

    if mode == 'register':

        if UserProfile.objects.filter(phone=phone).exists():
            return JsonResponse({
                'success': False,
                'message': 'این شماره همراه قبلاً ثبت‌نام کرده است.'
            }, status=400)

        try:
            validate_password(password)
        except ValidationError as error:
            return JsonResponse({
                'success': False,
                'message': ' '.join(error.messages)
            }, status=400)

        user = User.objects.create_user(
            username=phone,
            password=password
        )

        UserProfile.objects.create(
            user=user,
            phone=phone,
            role=selected_role,
            is_approved=(selected_role != 'manager')
        )

        if selected_role == 'manager':
            return JsonResponse({
                'success': True,
                'message': 'ثبت‌نام انجام شد. حساب شما پس از تأیید مدیر سیستم فعال می‌شود.',
                'pending': True
            })
            login(request, user)

        return JsonResponse({
            'success': True,
            'message': 'ثبت‌نام با موفقیت انجام شد.'
        })

    elif mode == 'login':

        user = authenticate(
            request,
            username=phone,
            password=password
        )

        if user is None:
            return JsonResponse({
                'success': False,
                'message': 'شماره همراه یا رمز عبور اشتباه است.'
            }, status=400)

        try:
            profile = user.profile
        except UserProfile.DoesNotExist:
            return JsonResponse({
                'success': False,
                'message': 'اطلاعات حساب کاربری کامل نیست.'
            }, status=400)

        if profile.role != selected_role:
            return JsonResponse({
                'success': False,
                'message': 'نقش انتخاب‌شده با حساب کاربری شما مطابقت ندارد.'
            }, status=400)

        if not profile.is_approved:
            return JsonResponse({
                'success': False,
                'message': 'حساب شما هنوز تأیید نشده است.'
            }, status=403)

        login(request, user)

        return JsonResponse({
            'success': True,
            'message': 'با موفقیت وارد شدید.'
        })

    return JsonResponse({
        'success': False,
        'message': 'عملیات نامعتبر است.'
    }, status=400)

