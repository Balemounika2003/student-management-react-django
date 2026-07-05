from django.contrib import admin
from .models import Student


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ('roll_no', 'name', 'email', 'phone', 'course', 'year', 'created_at')
    list_filter = ('course', 'year')
    search_fields = ('name', 'roll_no', 'email')
    ordering = ('name',)
