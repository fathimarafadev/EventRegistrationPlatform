from rest_framework import serializers
from .models import Event
from django.contrib.auth.models import User
from .models import Registration


class EventSerializer(serializers.ModelSerializer):
    class Meta:
        model = Event
        fields = '__all__'

        class RegistrationSerializer(serializers.ModelSerializer):
            class Meta:
                model = Registration
                fields = '__all__'
