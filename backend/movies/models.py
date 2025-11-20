from django.db import models

# Model simples para favoritos (opcional)
class Favorite(models.Model):
    movie_id = models.IntegerField()
    movie_title = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.movie_title
