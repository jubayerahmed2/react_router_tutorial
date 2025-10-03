import { getContact, getContacts } from "../contacts";

const contactsLoader = async ({ request }) => {
  const url = new URL(request.url);
  const search = url.searchParams.get("search");

  const contacts = await getContacts(search);
  return { contacts, search };
};

const contactLoader = async ({ params }) => {
  const contact = await getContact(params.contactId);
  return { contact };
};

export { contactLoader, contactsLoader };
