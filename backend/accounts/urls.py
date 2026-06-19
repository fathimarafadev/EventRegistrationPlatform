from django.urls import path
from .views import register
from  .views import login
from .views import events
from .views import  register_for_event

urlpatterns = [
    path('register/', register, name='register'),
    path('login/', login, name='login'),
    path('events/', events, name='events'),
    path('register_for_event/', register_for_event, name='register_for_event'),
]