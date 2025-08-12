export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const backendForm = new FormData();
    backendForm.append("cloth", formData.get("cloth") as Blob);
    backendForm.append("user", formData.get("user") as Blob);

    const backendResponse = await fetch("https://96d8e774c204.ngrok-free.app/vton", {
      method: "POST",
      body: backendForm,
    });
    console.log(backendForm);
    console.log(backendResponse);
    if (!backendResponse.ok) {
      return new Response(JSON.stringify({ error: "FastAPI VTON failed" }), {
        status: backendResponse.status,
      });
    }

    const arrayBuffer = await backendResponse.arrayBuffer();
    return new Response(arrayBuffer, {
      headers: { "Content-Type": "image/png" },
    });
  } catch (error) {
    console.error("Error proxying to FastAPI:", error);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}
