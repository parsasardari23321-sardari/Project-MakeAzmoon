from django.urls import path 
from.import views

app_name='first_app'

urlpatterns= [
    path('features/',views.features_view, name='features'),
    path('how-it-works/',views.how_it_works_view, name='how_it_works'),
    path('pricing/',views.pricing_view, name='pricing'),
    path('auth/',views.auth_view, name='auth'),
    path('auth/api/',views.auth_api, name='auth_api'),
]
