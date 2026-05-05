from django.urls import path
from .views import RegisterView, CurrentUserView, ChangePasswordView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('me/', CurrentUserView.as_view()),
    path('change-password/', ChangePasswordView.as_view()),
]

