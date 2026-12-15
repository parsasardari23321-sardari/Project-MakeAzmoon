from django.shortcuts import render
from django.http import HttpResponse
from . models import *

# Create your views here.
from django.http import JsonResponse
from django.shortcuts import render
from .models import Exam


def home_view(request):
      exams = Exam.objects.all()[:5]
      return render(request, 'index.html', {'exams': exams})  



def chat_bot_api(request):
  if request.method == 'POST':
    user_message = request.POST.get('message', '')
    bot_reply = (
        f'حتماً! برای ساخت آزمون درباره «{user_message}» پایه و تعداد سوال‌ها'
        ' را مشخص کن تا شروع کنیم.'
    )
    return JsonResponse({'status': 'success', 'reply': bot_reply})
  return JsonResponse({'status': 'error'}, status=400)


def features(request):
    return render(request, 'features.html')

def how_it_works(request):
    return render(request, 'how-it-works.html')
  
def faq_view(request):
    return render(request, 'faq.html')


def pricing_view(request):
    return render(request, 'pricing.html')

