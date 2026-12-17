const form = document.querySelector('.feedback-form');
const emailInput = document.querySelector('.form-email');
const messageInput = document.querySelector('.form-textarea');

const storageKey = 'feedback-form-state';

const formState = {
  email: '',
  message: '',
};

const savedState = localStorage.getItem(storageKey);
if (savedState) {
  const state = JSON.parse(savedState);
  formState.email = state.email;
  formState.message = state.message;
  emailInput.value = state.email;
  messageInput.value = state.message;
}

form.addEventListener('input', event => {
  const { name, value } = event.target;

  formState[name] = value.trim();

  localStorage.setItem(storageKey, JSON.stringify(formState));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (formState.email === '' || formState.message === '') {
    alert('Fill please all fields');
    return;
  }
  console.log(formState);
  localStorage.removeItem(storageKey);
  formState.email = '';
  formState.message = '';
  form.reset();
});
