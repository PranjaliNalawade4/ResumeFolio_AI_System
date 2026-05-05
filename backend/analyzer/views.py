from django.shortcuts import render

# Create your views here.
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status

from .serializers import ResumeUploadSerializer
from .utils import (
    extract_text_from_pdf,
    extract_text_from_docx,
    analyze_resume
)


class ResumeAnalyzeView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ResumeUploadSerializer(data=request.data)

        if serializer.is_valid():
            role = serializer.validated_data["role"]
            resume = serializer.validated_data["resume"]

            # Extract text
            if resume.name.lower().endswith(".pdf"):
                text = extract_text_from_pdf(resume)

            elif resume.name.lower().endswith(".docx"):
                text = extract_text_from_docx(resume)

            else:
                return Response(
                    {"error": "Only PDF or DOCX allowed"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            result = analyze_resume(text, role)

            return Response(result)

        return Response(serializer.errors, status=400)