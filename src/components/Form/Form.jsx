import { useState } from "react";
import Icon from "../Icon.jsx";
import "./Form.css";

const emptyProfile = {
  name: "",
  email: "",
  country: "",
  gender: "",
  interests: [],
  comments: "",
  terms: false,
};

function validate(profile) {
  const errors = {};
  if (!profile.name.trim()) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) {
    errors.email = "Enter a valid email, like alex@example.com.";
  }
  if (!profile.terms) errors.terms = "Accept the terms to submit your profile.";
  return errors;
}

function ProfilePreview({ profile }) {
  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
  return (
    <aside className="preview panel">
      <div className="avatar">
        {initials.toUpperCase() || <Icon name="user" />}
      </div>
      <span className="eyebrow">Live preview</span>
      <h2>{profile.name.trim() || "Your name"}</h2>
      <p>{profile.email || "Your email"}</p>
      <p>{[profile.country, profile.gender].filter(Boolean).join(" · ")}</p>
      <div className="tags">
        {profile.interests.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <p>{profile.comments}</p>
    </aside>
  );
}

export default function Form() {
  const [profile, setProfile] = useState(emptyProfile);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const errors = validate(profile);

  function update(event) {
    const { name, value, checked } = event.target;
    let next = value;
    if (name === "terms") next = checked;
    if (name === "interests") {
      next = checked
        ? [...profile.interests, value]
        : profile.interests.filter((item) => item !== value);
    }
    setProfile({ ...profile, [name]: next });
  }

  function submit(event) {
    event.preventDefault();
    setTouched({ name: true, email: true, terms: true });
    const firstError = Object.keys(errors)[0];
    if (firstError) {
      event.currentTarget.elements.namedItem(firstError).focus();
      return;
    }
    setSubmitted(true);
    window.scrollTo(0, 0);
  }

  function clear() {
    setProfile(emptyProfile);
    setTouched({});
    setSubmitted(false);
  }

  return (
    <>
      <h1>Profile form</h1>
      <p>
        Preview your profile as you type. Your details stay in this browser.
      </p>
      <div className="profile-layout">
        <ProfilePreview profile={profile} />
        {submitted ? (
          <section className="panel confirmation">
            <Icon name="check" />
            <h2 role="status">Profile submitted successfully</h2>
            <p>This is a demo. Your details were not sent to a server.</p>
            <button className="primary" onClick={() => setSubmitted(false)}>
              Edit profile
            </button>
            <button onClick={clear}>Start over</button>
          </section>
        ) : (
          <form className="panel profile" onSubmit={submit} noValidate>
            <div className="row">
              <h2>Personal details</h2>
              <small>* Required</small>
            </div>
            <div className="pair">
              {["name", "email"].map((key) => {
                const error = touched[key] && errors[key];
                return (
                  <div className="field" key={key}>
                    <label htmlFor={key}>
                      {key === "name" ? "Full name" : "Email address"} *
                    </label>
                    <input
                      id={key}
                      name={key}
                      type={key === "name" ? "text" : "email"}
                      placeholder={
                        key === "name" ? "Alex Morgan" : "alex@example.com"
                      }
                      autoComplete={key}
                      required
                      value={profile[key]}
                      onChange={update}
                      onBlur={() => setTouched({ ...touched, [key]: true })}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? key + "-error" : undefined}
                    />
                    {error && (
                      <p className="error" id={key + "-error"} role="alert">
                        {error}
                      </p>
                    )}
                  </div>
                );
              })}
              <div className="field">
                <label htmlFor="country">Country</label>
                <select
                  id="country"
                  name="country"
                  value={profile.country}
                  onChange={update}
                >
                  <option value="">Select country</option>
                  {["Ecuador", "Colombia", "Peru", "Other"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
              <fieldset>
                <legend>Gender</legend>
                <div className="choices">
                  {["Male", "Female", "Other"].map((item) => (
                    <label key={item}>
                      <input
                        type="radio"
                        name="gender"
                        value={item}
                        onChange={update}
                        checked={profile.gender === item}
                      />
                      {item}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
            <fieldset>
              <legend>Interests</legend>
              <div className="choices interests">
                {["Sports", "Music", "Technology", "Reading"].map((item) => (
                  <label key={item}>
                    <input
                      type="checkbox"
                      name="interests"
                      value={item}
                      onChange={update}
                      checked={profile.interests.includes(item)}
                    />
                    {item}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="field">
              <div className="row">
                <label htmlFor="comments">Comments</label>
                <small>{profile.comments.length}/200</small>
              </div>
              <textarea
                id="comments"
                name="comments"
                rows="3"
                maxLength={200}
                placeholder="Tell us a little about yourself…"
                value={profile.comments}
                onChange={update}
              />
            </div>
            <div>
              <label className="terms">
                <input
                  type="checkbox"
                  name="terms"
                  checked={profile.terms}
                  required
                  onChange={update}
                  aria-invalid={Boolean(touched.terms && errors.terms)}
                  aria-describedby={
                    touched.terms && errors.terms ? "terms-error" : undefined
                  }
                />
                I accept the terms and conditions *
              </label>
              {touched.terms && errors.terms && (
                <p id="terms-error" role="alert" className="error">
                  {errors.terms}
                </p>
              )}
            </div>
            <div className="row actions">
              <button type="button" className="quiet" onClick={clear}>
                Clear
              </button>
              <button className="primary">
                Submit profile <Icon name="arrow" />
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}
