import os
import PyPDF2

def load_pdfs(folder="notes"):

    documents = []

    for file in os.listdir(folder):

        if file.endswith(".pdf"):

            path = os.path.join(folder, file)

            reader = PyPDF2.PdfReader(open(path, "rb"))

            for page in reader.pages:

                text = page.extract_text()

                if text:
                    documents.append(text)

    return documents