import { redirect } from "react-router-dom";
import { createContact, deleteContact, updateContact } from "../contacts";

// Create a new contact
export async function createContactAction() {
  const contact = await createContact();
  return redirect(`/contacts/${contact.id}/edit`);
}

// update a contact
export async function updateContactAction({ request, params }) {
  const formData = await request.formData();
  const updates = Object.fromEntries(formData);
  await updateContact(params.contactId, updates);
  return redirect(`/contacts/${params.contactId}`);
}

// delete a contact
export async function deleteContactAction({ params: { contactId } }) {
  await deleteContact(contactId);
  return redirect("/");
}

// toggleFavorite
export async function toggleFavoriteAction({ request, params }) {
  const formData = await request.formData();
  return updateContact(params.contactId, {
    favorite: formData.get("favorite") === "true",
  });
}
