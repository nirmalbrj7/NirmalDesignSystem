'use client';

import { useId, useRef, useState, type FormEvent } from 'react';

export default function ProjectName() {
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [preview, setPreview] = useState('');

  function previewName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = name.trim();
    if (!value) {
      setPreview('');
      setError('Enter a project name.');
      requestAnimationFrame(() => field.current?.focus());
      return;
    }
    setError('');
    setPreview(value);
  }

  return (
    <form className="nds-stack" noValidate onSubmit={previewName}>
      <div className="nds-field">
        <label className="nds-field__label" htmlFor={id}>Project name (required)</label>
        <div className="nds-field__control">
          <input
            id={id}
            ref={field}
            className="nds-field__input"
            type="text"
            value={name}
            required
            maxLength={60}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? id + '-error ' + id + '-help' : id + '-help'}
            onChange={(event) => {
              setName(event.currentTarget.value);
              setError('');
              setPreview('');
            }}
          />
        </div>
        <p className="nds-field__help" id={id + '-help'}>Use up to 60 characters.</p>
        {error && <p className="nds-field__error" id={id + '-error'}>{error}</p>}
      </div>
      <div>
        <button className="nds-btn nds-btn--primary" type="submit">Preview name</button>
      </div>
      <div role="status">
        {preview && <p className="nds-banner nds-banner--success">Preview: {preview}</p>}
      </div>
    </form>
  );
}
