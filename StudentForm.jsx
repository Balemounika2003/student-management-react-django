import csv

from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.db.models import Count
from django.http import HttpResponse

from rest_framework import viewsets, status, permissions
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Student
from .serializers import (
    RegisterSerializer, LoginSerializer, UserSerializer, StudentSerializer,
)


class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            token, _ = Token.objects.get_or_create(user=user)
            return Response({
                'token': token.key,
                'user': UserSerializer(user).data,
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        username = serializer.validated_data['username']
        password = serializer.validated_data['password']

        user = authenticate(request, username=username, password=password)
        if user is None:
            return Response(
                {'detail': 'Invalid username or password.'},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        token, _ = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'user': UserSerializer(user).data,
        })


class LogoutView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        try:
            request.user.auth_token.delete()
        except (AttributeError, Token.DoesNotExist):
            pass
        return Response({'detail': 'Logged out successfully.'})


class MeView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)


class DashboardView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        total_students = Student.objects.count()
        course_counts = list(
            Student.objects.values('course')
            .annotate(total=Count('id'))
            .order_by('-total')
        )
        recent_students = StudentSerializer(
            Student.objects.order_by('-created_at')[:5], many=True
        ).data

        return Response({
            'total_students': total_students,
            'course_counts': course_counts,
            'recent_students': recent_students,
        })


class StudentViewSet(viewsets.ModelViewSet):
    """
    Provides list, create, retrieve, update, partial_update, destroy
    for /api/students/ and /api/students/<id>/
    Supports ?query=&search_by=name|roll_no for searching.
    """
    serializer_class = StudentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = Student.objects.all()
        query = self.request.query_params.get('query', '').strip()
        search_by = self.request.query_params.get('search_by', 'name')

        if query:
            if search_by == 'roll_no':
                queryset = queryset.filter(roll_no__icontains=query)
            else:
                queryset = queryset.filter(name__icontains=query)

        return queryset


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def export_csv_view(request):
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="students.csv"'

    writer = csv.writer(response)
    writer.writerow(['Roll No', 'Name', 'Email', 'Phone', 'Course', 'Year', 'Address'])

    for student in Student.objects.all():
        writer.writerow([
            student.roll_no, student.name, student.email, student.phone,
            student.get_course_display(), student.get_year_display(), student.address,
        ])

    return response
