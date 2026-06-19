from django.contrib.auth.models import User
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth import authenticate
from rest_framework import status
from .serializers import EventSerializer
from .models import Event
from .models import Registration


@api_view(['POST'])
def register(request):
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')

    # if not username or not password or not email:
    #     return Response({'error': 'Username, password, and email are required.'}, status=status.HTTP_400_BAD_REQUEST)

    # if User.objects.filter(username=username).exists():
    #     return Response({'error': 'Username already exists.'}, status=status.HTTP_400_BAD_REQUEST)

    user = User.objects.create_user(username=username, password=password, email=email)
    user.save()

    return Response({'message': 'User registered successfully.'}, status=status.HTTP_201_CREATED) 

@api_view(['POST'])
def login(request):
    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(request, username=username, password=password)

    if user is not None:
        return Response(
            {'message': 'Login successful.'},
            status=status.HTTP_200_OK
        )
    else:
        return Response(
            {'error': 'Invalid username or password.'},
            status=status.HTTP_401_UNAUTHORIZED
        )
@api_view(['GET', 'POST'])
def events(request):
    if request.method == 'GET':
        events = Event.objects.all()
        serializer = EventSerializer(events, many=True)
        return Response(serializer.data)

    serializer = EventSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
def register_for_event(request):
    user_id = request.data.get('user_id')
    event_id = request.data.get('event_id')

    try:
        user = User.objects.get(id=user_id)
        event = Event.objects.get(id=event_id)
    except (User.DoesNotExist, Event.DoesNotExist):
        return Response(
            {'error': 'User or Event not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    registration = Registration.objects.create(
        user=user,
        event=event
    )

    return Response(
        {'message': 'User registered for the event successfully.'},
        status=status.HTTP_201_CREATED
    )
  