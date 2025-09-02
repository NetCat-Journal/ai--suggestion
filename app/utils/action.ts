"use server";

export async function formSubmit(formData: FormData) {
    const whats_about = formData.get("whats_about");
    return { whats_about };
}