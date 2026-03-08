# Productivity Classifier Chrome Extension

## Overview
This project is an NLP-based productivity classifier that detects whether a webpage or content is productive or unproductive.
The system uses a DistilBERT transformer model to classify text such as webpage titles and descriptions.
A Chrome extension collects webpage content and sends it to a backend API for classification.
If the content is classified as unproductive, the extension warns the user and can automatically close the webpage after a set time.

## Technologies Used
- Python
- FastAPI
- HuggingFace Transformers
- DistilBERT
- Chrome Extension (JavaScript)
- NLP Text Classification

## Project Structure

backend/
FastAPI server for model inference

extension/
Chrome extension files (manifest, content script, background script)

notebooks/
Jupyter notebooks used for dataset preparation and model training

sample_dataset/
Example dataset samples for productive and unproductive categories

## Model
The classification model is based on DistilBERT fine-tuned for binary text classification.

Classes:
- Productive
- Unproductive

## Future Improvements
- Improve dataset size and balance
- Improve classification accuracy
- Add productivity analytics dashboard
- Deploy API server online
