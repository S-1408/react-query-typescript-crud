import { useEffect, useState } from "react";
import type { CreateUserRequest, UserFormProps } from "../types/user";
import { useAddUser } from "../hooks/users/useAddUser";
import { useUpdateUser } from "../hooks/users/useUpdateUser";

// Hooks can never be called inside
// if
// else
// loop
// callback

const INITIAL_FORM_DATA:CreateUserRequest ={
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    image: "",
  }

const UserForm = ({ mode, user }: UserFormProps) => {
  const [formData, setFormData] = useState<CreateUserRequest>(INITIAL_FORM_DATA);

  useEffect(() => {
    if (mode === "edit" && user) {
      const { id, ...userData } = user;
      setFormData(userData);
    } else {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        image: "",
      });
    }
  }, [mode, user]);

  const addMutation = useAddUser();
  const updateMutation = useUpdateUser();
  const mutation = mode === "add" ? addMutation: updateMutation

  const {isPending,isSuccess,isError,error} = mutation;

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    // ts knows this function handles a form submit event so it correctly types the event object and gives autocomplte and compile time checks
    e.preventDefault();

    if (mode === "add") {
      addMutation.mutate(formData,{
        onSuccess:()=>{
          setFormData(INITIAL_FORM_DATA)
        }
      });
    } else {
      updateMutation.mutate({
        id: user.id ,
        ...formData,
      });
    }
  };

  return (
    <section>
      <h1>{mode === "add" ? "Add User Form" : "User Edit Form"} </h1>
      {isSuccess && <p role="status">{mode==="add"?"User Added Successfully":"User updated Successfully"}</p>}
      {isError && <p role="alert">{error.message}</p>}
      <form onSubmit={handleSubmit}>
        <label htmlFor="firstName">First Name</label>
        <input
          id="firstName"
          type="text"
          name="firstName"
          value={formData.firstName}
          placeholder="First Name"
          onChange={handleChange}
          aria-describedby="firstname-error"
          // aria-invalid={!!errors.firstName} // if error.firstname exist
          required
          autoComplete="given-name"
        />
        {/* {errors.firstName && (
          <p id="firstname-error" role="alert">
            First Name is required
          </p>
        )} */}

        <label htmlFor="lastName">Last Name</label>
        <input
          id="lastName"
          type="text"
          name="lastName"
          value={formData.lastName}
          placeholder="Last Name"
          onChange={handleChange}
          aria-describedby="lastName-error"
          required
          autoComplete="family-name"
        />
        {/* <p id="lastName-error" role="alert">
          Last Name
        </p> */}

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="text"
          name="email"
          value={formData.email}
          placeholder="Email"
          onChange={handleChange}
          aria-describedby="email-error"
          required
          autoComplete="email"
        />
        {/* <p id="email-error" role="alert"></p> */}

        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          type="text"
          name="phone"
          value={formData.phone}
          placeholder="Phone"
          onChange={handleChange}
          aria-describedby="phone-error"
          required
          autoComplete="tel"
        />
        {/* <p id="phone-error" role="alert"></p> */}

        <label htmlFor="image">Image</label>
        <input
          id="image"
          type="text"
          name="image"
          value={formData.image}
          placeholder=""
          onChange={handleChange}
          aria-describedby="image-error"
          required
        />
        {/* <p id="image-error" role="alert"></p> */}
        <button type="submit" disabled={isPending}>
          {isPending ? mode==="add"?"Saving":"Updating" :mode==="add"?"Add User":"Update user"}
        </button>
      </form>
    </section>
  );
};

export default UserForm;

// Sematic Element - "Semantic elements describe the purpose of the content.They improve accessibility, keyboard navigation, screen reader support, readability, and SEO."
// Screen readers don't treat placeholders as reliable labels.add levels to each input
