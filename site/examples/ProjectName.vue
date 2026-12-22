<script setup lang="ts">
import { nextTick, ref, useId } from 'vue';

const id = useId();
const field = ref<HTMLInputElement | null>(null);
const name = ref('');
const error = ref('');
const preview = ref('');

async function previewName() {
  const value = name.value.trim();
  if (!value) {
    preview.value = '';
    error.value = 'Enter a project name.';
    await nextTick();
    field.value?.focus();
    return;
  }
  error.value = '';
  preview.value = value;
}

function clearFeedback() {
  error.value = '';
  preview.value = '';
}
</script>

<template>
  <form class="nds-stack" novalidate @submit.prevent="previewName">
    <div class="nds-field">
      <label class="nds-field__label" :for="id">Project name (required)</label>
      <div class="nds-field__control">
        <input
          :id="id"
          ref="field"
          v-model="name"
          class="nds-field__input"
          type="text"
          required
          maxlength="60"
          :aria-invalid="error ? true : undefined"
          :aria-describedby="error ? id + '-error ' + id + '-help' : id + '-help'"
          @input="clearFeedback"
        />
      </div>
      <p :id="id + '-help'" class="nds-field__help">Use up to 60 characters.</p>
      <p v-if="error" :id="id + '-error'" class="nds-field__error">{{ error }}</p>
    </div>
    <div>
      <button class="nds-btn nds-btn--primary" type="submit">Preview name</button>
    </div>
    <div role="status">
      <p v-if="preview" class="nds-banner nds-banner--success">Preview: {{ preview }}</p>
    </div>
  </form>
</template>
