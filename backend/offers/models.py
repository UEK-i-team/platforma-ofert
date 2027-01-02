from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import F, Q


class Company(models.Model):
    name = models.CharField(max_length=255, unique=True)
    website = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Firma"
        verbose_name_plural = "Firmy"
        ordering = ["name"]

    def __str__(self):
        return self.name


class UEKMajor(models.Model):
    name = models.CharField(max_length=255, unique=True)
    slug = models.SlugField(max_length=255, unique=True)

    class Meta:
        verbose_name = "Kierunek UEK"
        verbose_name_plural = "Kierunki UEK"
        ordering = ["name"]

    def __str__(self):
        return self.name


class Tag(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True)

    class Meta:
        verbose_name = "Tag"
        verbose_name_plural = "Tagi"
        ordering = ["name"]

    def __str__(self):
        return self.name


class Offer(models.Model):
    class WorkMode(models.TextChoices):
        REMOTE = "remote", "Zdalnie"
        HYBRID = "hybrid", "Hybrydowo"
        ONSITE = "onsite", "Stacjonarnie"

    class Schedule(models.TextChoices):
        PART_TIME = "part-time", "Część etatu"
        FULL_TIME = "full-time", "Pełny etat"
        FLEXIBLE = "flexible", "Elastyczny"

    class ExperienceLevel(models.TextChoices):
        INTERN = "intern", "Stażysta"
        JUNIOR = "junior", "Junior"

    title = models.CharField(max_length=255)
    company = models.ForeignKey(
        Company, on_delete=models.CASCADE, related_name="offers"
    )
    source_url = models.URLField(max_length=500, unique=True)
    work_mode = models.CharField(max_length=20, choices=WorkMode.choices)
    schedule = models.CharField(max_length=20, choices=Schedule.choices)
    experience_level = models.CharField(
        max_length=20, choices=ExperienceLevel.choices
    )
    location = models.CharField(max_length=255)
    salary_min = models.PositiveIntegerField(null=True, blank=True)
    salary_max = models.PositiveIntegerField(null=True, blank=True)
    description = models.TextField(blank=True)
    majors = models.ManyToManyField(UEKMajor, blank=True, related_name="offers")
    tags = models.ManyToManyField(Tag, blank=True, related_name="offers")
    expires_at = models.DateTimeField(null=True, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Oferta"
        verbose_name_plural = "Oferty"
        ordering = ["-created_at"]
        constraints = [
            models.CheckConstraint(
                condition=Q(salary_min__lte=F("salary_max"))
                | Q(salary_min__isnull=True)
                | Q(salary_max__isnull=True),
                name="salary_min_lte_salary_max",
                violation_error_message="Minimalne wynagrodzenie nie może być większe niż maksymalne.",
            )
        ]

    def clean(self):
        super().clean()
        if self.salary_min is not None and self.salary_max is not None:
            if self.salary_min > self.salary_max:
                raise ValidationError({
                    "salary_min": (
                        "Minimalne wynagrodzenie nie może być większe niż"
                        " maksymalne."
                    )
                })

    def __str__(self):
        return f"{self.title} - {self.company.name}"
