import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBook } from "../api/books";
import { uploadImages } from "../api/uploads";
import SectionTitle from "../components/SectionTitle";

const initialState = {
  title: "",
  author: "",
  genre: "",
  condition: "Good",
  description: ""
};

export default function PostBookPage() {
  const [form, setForm] = useState(initialState);
  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      let photos = [];
      if (files.length) {
        const upload = await uploadImages(files);
        photos = upload.urls;
      }
      await createBook({ ...form, photos });
      navigate("/my-shelf");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <SectionTitle
        eyebrow="Post Book"
        title="List a book for community lending"
        subtitle="Every new listing enters the admin review queue before it goes public."
      />
      <form className="card form-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Title
            <input className="input" name="title" value={form.title} onChange={updateField} required />
          </label>
          <label>
            Author
            <input className="input" name="author" value={form.author} onChange={updateField} required />
          </label>
          <label>
            Genre
            <input className="input" name="genre" value={form.genre} onChange={updateField} required />
          </label>
          <label>
            Condition
            <select className="input" name="condition" value={form.condition} onChange={updateField}>
              <option>Like New</option>
              <option>Good</option>
              <option>Fair</option>
              <option>Well Loved</option>
            </select>
          </label>
          <label className="full-span">
            Description
            <textarea
              className="input textarea"
              name="description"
              value={form.description}
              onChange={updateField}
              required
            />
          </label>
          <label className="full-span">
            Photos
            <input type="file" multiple accept="image/*" onChange={(event) => setFiles(event.target.files)} />
          </label>
        </div>
        {message ? <p className="error-text">{message}</p> : null}
        <button type="submit" className="button primary" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit for Review"}
        </button>
      </form>
    </div>
  );
}
