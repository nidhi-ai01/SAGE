import numpy as np
import faiss
from sentence_transformers import SentenceTransformer
from pdf_loader import load_pdfs

model = SentenceTransformer("all-MiniLM-L6-v2")

documents = []
index = None


def initialize_rag():

    global documents, index

    documents = load_pdfs("notes")

    embeddings = model.encode(documents)

    dim = embeddings.shape[1]

    index = faiss.IndexFlatL2(dim)

    index.add(np.array(embeddings))


def search_notes(question):

    query_vector = model.encode([question])

    D, I = index.search(np.array(query_vector), 3)

    context = ""

    for i in I[0]:
        context += documents[i] + "\n"

    return context