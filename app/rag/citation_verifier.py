
from langchain_openai import ChatOpenAI
from app.config import OPENROUTER_API_KEY, LLM_MODEL
from app.vectorstore.chroma_manager import get_vector_store


llm = ChatOpenAI(
    model=LLM_MODEL,
    api_key=OPENROUTER_API_KEY,
    base_url="https://openrouter.ai/api/v1",
    temperature=0.1
)


def verify_citation(citing_statement: str):

    vector_store = get_vector_store(
        collection_name="citeguard_research"
    )

    documents = vector_store.similarity_search(
        citing_statement,
        k=4
    )

    if not documents:
        return "INSUFFICIENT EVIDENCE: No relevant source passages found."

    source_context = ""

    for doc in documents:
        source = doc.metadata.get("source", "Unknown")
        page = doc.metadata.get("page", "Unknown")

        source_context += (
            f"\nSource: {source}\n"
            f"Page: {page}\n"
            f"Content: {doc.page_content}\n"
        )

    prompt = f"""
You are CiteGuard AI, a research citation verification expert.

Compare the citing statement with the original research evidence.

CITING STATEMENT:
{citing_statement}

ORIGINAL RESEARCH EVIDENCE:
{source_context}

Check whether the citing statement:
1. Accurately represents the original findings.
2. Exaggerates or overstates the findings.
3. Contradicts or reverses the findings.
4. Removes important qualifications or limitations.

Return:
- VERDICT: SUPPORTED, EXAGGERATED, CONTRADICTED, or INSUFFICIENT EVIDENCE
- EXPLANATION: Explain the comparison.
- EVIDENCE: Quote the relevant original passage.
- SOURCE: Give the available source and page.

Do not invent evidence. If the retrieved passages are insufficient,
return INSUFFICIENT EVIDENCE.
"""

    response = llm.invoke(prompt)

    return response.content
