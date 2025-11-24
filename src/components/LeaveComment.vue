<template>
  <section class="leave-comment-section">
    <h2 class="leave-title">Leave a Comment</h2>
    <form class="comment-form" @submit.prevent="handleSubmit">
      <div class="left-side">
        <div class="form-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            v-model="formData.name"
            required
          />
        </div>
        <div class="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            v-model="formData.email"
            required
          />
        </div>
      </div>
      <div class="right-side">
        <div class="form-group">
          <label>Comment</label>
          <textarea
            name="comment"
            placeholder="Enter your comment"
            v-model="formData.comment"
            required
          ></textarea>
        </div>
        <button
          type="submit"
          class="submit-btn"
          :disabled="isSubmitting"
        >
          {{ isSubmitting ? 'Posting...' : 'Post Now' }}
        </button>
        <div v-if="responseMessage" class="comment-response-message">
          {{ responseMessage }}
        </div>
      </div>
    </form>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import emailjs from 'emailjs-com';

const formData = ref({
  name: '',
  email: '',
  comment: ''
});

const responseMessage = ref('');
const isSubmitting = ref(false);

const handleSubmit = async () => {
  isSubmitting.value = true;

  try {
    const result = await emailjs.send(
      'service_ur805bv',
      'template_n3ietlx',
      {
        name: formData.value.name,
        email: formData.value.email,
        message: formData.value.comment,
        subject: 'Comment from Blog/portfolio'
      },
      'k9DON1QOURsc2jBsy'
    );

    if (result.status === 200) {
      responseMessage.value = 'Thank you for your comment!';
      formData.value = {
        name: '',
        email: '',
        comment: ''
      };
    } else {
      responseMessage.value = 'Something went wrong. Please try again.';
    }
  } catch (error) {
    console.error('EmailJS Error:', error);
    responseMessage.value = 'Failed to submit comment. Please try again.';
  } finally {
    isSubmitting.value = false;

    // Hide the response message after 5 seconds
    setTimeout(() => {
      responseMessage.value = '';
    }, 5000);
  }
};
</script>

<style scoped>
.leave-comment-section {
  background: #fff;
  padding: 3rem;
  max-width: 800px;
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  opacity: 0;
  transform: translateY(40px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.leave-title {
  font-size: 3rem;
  font-weight: 700;
  color: #101010;
  margin-bottom: 2rem;
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.2s;
}

.comment-form .button {
  align-items: center;
}

.comment-form {
  width: 100%;
  max-width: 1408px;
  height: auto;
  margin: 0 auto;
  display: flex;
  flex-direction: row;
  gap: 1.5rem;
  border: 1px solid #E6E6E6;
  border-radius: 1rem;
  padding: 2.5rem;
  justify-content: center;
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.7s ease-out forwards;
  animation-delay: 0.4s;
  transition: box-shadow 0.3s ease;
}

.comment-form:hover {
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
}

.left-side, .right-side {
  width: 100%;
  max-width: 583px !important;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
  margin: 0 1rem;
  opacity: 0;
  transform: translateY(20px);
  animation: staggeredFadeIn 0.6s ease-out forwards;
}

.left-side {
  animation-delay: 0.6s;
}

.right-side {
  animation-delay: 0.8s;
}

.right-side {
  align-items: flex-end;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-size: 1.25rem;
  font-weight: 400;
  margin-bottom: 0.5rem;
  color: #000;
  line-height: 100%;
  letter-spacing: 0%;
  font-family: DM Sans, sans-serif;
  transition: color 0.3s ease;
}

.form-group label:hover {
  color: #A7F46A;
}

.form-group input,
.form-group textarea {
  Width: 583px;
  Height: 76px;
  left: 87px;
  padding: 1.25rem;
  color: #101010;
  background: #ffffff;
  border: 1px solid #e3e3e3;
  border-radius: 16px;
  font-size: 1rem;
  transition: all 0.3s ease;
  transform: translateY(0);
}

.form-group input:hover,
.form-group textarea:hover {
  border-color: #A7F46A;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(167, 244, 106, 0.15);
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #A7F46A;
  box-shadow: 0 0 0 3px rgba(167, 244, 106, 0.2);
  transform: translateY(-2px) scale(1.01);
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #898989;
}

.form-group textarea {
  resize: vertical;
  min-height: 200px;
}

.submit-btn {
  width: 300px;
  background: #A7F46A;
  border: none;
  border-radius: 8px;
  padding: 1rem;
  font-size: 1.01rem;
  font-weight: 600;
  cursor: pointer;
  color: #000;
  letter-spacing: -0.6px;
  line-height: 2rem;
  text-align: center;
  align-self: center;
  transition: all 0.3s ease;
  transform: translateY(0);
  box-shadow: 0 4px 15px rgba(167, 244, 106, 0.3);
  opacity: 0;
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 1s;
}

.submit-btn:hover {
  background: #94e45b;
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(167, 244, 106, 0.4);
}

.submit-btn:active {
  transform: translateY(-1px);
  box-shadow: 0 3px 10px rgba(167, 244, 106, 0.4);
}

.submit-btn {
  align-self: flex-end;
}

.comment-response-message {
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  background-color: #A7F46A;
  color: #000000;
  border-radius: 8px;
  font-size: 0.875rem;
  text-align: center;
  animation: slideInFromBottom 0.4s ease-out;
  opacity: 1;
  transform: translateY(0);
  box-shadow: 0 4px 12px rgba(167, 244, 106, 0.3);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  background-color: #cccccc;
  transform: translateY(0);
  box-shadow: none;
}

/* Keyframe animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes staggeredFadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInFromBottom {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInOut {
  0% {
    opacity: 0;
    transform: translateY(-10px);
  }
  10% {
    opacity: 1;
    transform: translateY(0);
  }
  90% {
    opacity: 1;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(-10px);
  }
}


/* Medium-Large Desktop (1200px - 1399px) - Perfect for 13-13.5" laptops */
@media screen and (min-width: 1200px) and (max-width: 1399px) {
.form-group input, .form-group textarea {
    Width: 520px;
}
}

@media (max-width: 480px) {
  .leave-comment-section {
    padding: 1rem;
    max-width: 100%;
  }

  .leave-title {
    font-size: 2rem;
    margin-bottom: 1rem;
    text-align: left;
  }

  .comment-form {
    flex-direction: column;
    width: 100%;
    height: auto;
    padding: 1rem;
    border-radius: 0.75rem;
    gap: 1rem;
    align-items: stretch;
  }

  .left-side, .right-side {
    max-width: 100% !important;
    width: 100%;
    margin: 0;
    padding: 0;
    gap: 1rem;
  }

  .form-group {
    width: 100%;
    gap: 0.5rem;
  }

  .form-group input,
  .form-group textarea {
    width: 100%;
    min-width: 0;
    max-width: 100%;
    font-size: 1rem;
    padding: 0.75rem;
    box-sizing: border-box;
  }

  .form-group label {
    font-size: 1.1rem;
  }

  .submit-btn {
    width: 100%;
    font-size: 1rem;
    padding: 0.75rem;
    align-self: stretch;
    margin-top: 0.5rem;
  }

  .comment-response-message {
    font-size: 0.8rem;
    padding: 0.5rem;
  }
}
</style>
