const form = document.querySelector('.feedback-form');

const emailInput = form.elements.email;
const messageInput = form.elements.message;

const storageKey = 'feedback-form-state';

const formData = {
  email: '',
  message: '',
};

const savedState = localStorage.getItem(storageKey);
if (savedState) {
  const state = JSON.parse(savedState);
  formData.email = state.email;
  formData.message = state.message;
  emailInput.value = state.email;
  messageInput.value = state.message;
}

form.addEventListener('input', event => {
  const { name, value } = event.target;

  formData[name] = value.trim();

  localStorage.setItem(storageKey, JSON.stringify(formData));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (formData.email === '' || formData.message === '') {
    alert('Fill please all fields');
    return;
  }
  console.log(formData);
  localStorage.removeItem(storageKey);
  formData.email = '';
  formData.message = '';
  form.reset();
});
