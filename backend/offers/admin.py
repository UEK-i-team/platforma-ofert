from django.contrib import admin
from .models import Offer, UEKMajor, Company, Tag

@admin.register(Company)
class CompanyAdmin(admin.ModelAdmin):
    list_display = ("name", "website", "created_at")
    search_fields = ("name",)
    ordering = ("name",)


@admin.register(UEKMajor)
class UEKMajorAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}

@admin.register(Offer)
class OfferAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "company",
        "work_mode",
        "schedule",
        "experience_level",
        "is_active",
        "expires_at",
    )
    list_filter = (
        "is_active",
        "work_mode",
        "schedule",
        "experience_level",
        "majors",
        "tags",
    )
    search_fields = ("title", "company__name", "location")
    filter_horizontal = ("majors", "tags")
    list_select_related = ("company",)
    list_editable = ("is_active",)