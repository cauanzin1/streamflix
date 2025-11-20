from django.urls import path
from . import views

urlpatterns = [
    path("movies/", views.movie_list, name="movie_list"),
    path("movies/<int:tmdb_id>/", views.movie_detail, name="movie_detail"),
    path("auth/login/", views.login_view, name="login"),
    path("favorites/", views.favorites_list_create, name="favorites_list_create"),
    path("favorites/<int:pk>/", views.favorites_delete, name="favorites_delete"),
]
