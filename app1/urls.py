from django.urls import path 
from.import views

app_name='first_app'



urlpatterns = [
    path('', views.home_view, name='home'),
    path('api/chat/', views.chat_bot_api, name='chat_api'),
    path('features/', views.features, name='features'),
    path('how-it-works/', views.how_it_works, name='how-it-works'),
    path('faq/', views.faq_view, name='faq'), 
     path('pricing/', views.pricing_view, name='pricing'),
]
