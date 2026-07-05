from django.db import models
from django.core.validators import RegexValidator


phone_validator = RegexValidator(
    regex=r'^\d{7,15}$',
    message="Phone number must contain only digits (7 to 15 numbers)."
)


class Student(models.Model):
    COURSE_CHOICES = [
        ('BCA', 'BCA'),
        ('BSC_CS', 'B.Sc Computer Science'),
        ('BTECH_CSE', 'B.Tech CSE'),
        ('BTECH_IT', 'B.Tech IT'),
        ('MCA', 'MCA'),
        ('MSC_CS', 'M.Sc Computer Science'),
        ('OTHER', 'Other'),
    ]

    YEAR_CHOICES = [
        (1, '1st Year'),
        (2, '2nd Year'),
        (3, '3rd Year'),
        (4, '4th Year'),
    ]

    name = models.CharField(max_length=100)
    roll_no = models.CharField(max_length=20, unique=True)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15, validators=[phone_validator])
    course = models.CharField(max_length=20, choices=COURSE_CHOICES)
    year = models.IntegerField(choices=YEAR_CHOICES)
    address = models.TextField(blank=True)
    photo = models.ImageField(upload_to='student_photos/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return f"{self.roll_no} - {self.name}"
