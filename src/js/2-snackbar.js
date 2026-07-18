// Описаний у документації
import iziToast from "izitoast";
// Додатковий імпорт стилів
import "izitoast/dist/css/iziToast.min.css";

const form = document.querySelector(`form`)
form.addEventListener('submit', () => {
  event.preventDefault()

  const delay = document.querySelector('input[name="delay"]').value;
  const selected = document.querySelector('input[name="state"]:checked');
  console.log(selected?.value);

  let isSuccess = true;
  if (selected?.value === "fulfilled") {
    isSuccess = true;
  } else {
    isSuccess = false;
  }

  // Create promise
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isSuccess) {
        resolve("Success! Value passed to resolve function");
      } else {
        reject("Error! Error passed to reject function");
      }
    }, delay);
  });

  promise
    .then(value => 
      iziToast.success({
        message: `✅ Fulfilled promise in ${delay}ms`,
        position: 'topRight',
      })
    // console.log(value)
    ) 
    .catch(error => 
     iziToast.error({
        message: `❌ Rejected promise in ${delay}ms`,
        position: 'topRight',
      }))
      // console.log(error))
    .finally(() => console.log("Promise settled"))

  form.reset()
})