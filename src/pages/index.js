import "./index.css";
import {
  config,
  resetValidation,
  hasInvalidInput,
  toggleButtonState,
  checkInputValidity,
  setEventListeners,
  enableValidation,
  clearEventListeners,
} from "../scripts/validation.js";

import Api from "../scripts/api.js";

const editProfileBtn = document.querySelector(".profile__edit-btn");
const editProfileModal = document.querySelector("#edit-profile-modal");
const editProfileCloseBtn = editProfileModal.querySelector(".form__close-btn");
const editProfileSubmitBtn =
  editProfileModal.querySelector(".form__submit-btn");

const editAvatarModel = document.querySelector("#edit-avatar-modal");
const editAvatarCloseBtn = editAvatarModel.querySelector(".form__close-btn");
const userAvatar = document.querySelector(".profile__avatar");
const avatarCover = document.querySelector(".profile__avatar-cover");
const editAvatarSmallScreenBtn = document.querySelector(
  ".profile__edit-avatar-smallscreen"
);
const editAvatarBtn = document.querySelector(".profile__edit-avatar");

const editAvatarForm = editAvatarModel.querySelector("#edit-avatar-form");
const editAvatarSubmitBtn = editAvatarModel.querySelector(".form__submit-btn");

const newPostBtn = document.querySelector(".profile__new-post-btn");
const newPostModal = document.querySelector("#new-post-modal");
const newPostCloseBtn = newPostModal.querySelector(".form__close-btn");
const newPostSubmitBtn = newPostModal.querySelector(".form__submit-btn");

const cardTemplate = document.querySelector("#card-template");
const cardList = document.querySelector(".cards__list");

const previewPostModal = document.querySelector("#preview-post-modal");
const previewPostCloseBtn = previewPostModal.querySelector(
  ".preview__close-btn"
);

const deletePostModal = document.querySelector("#delete-post-modal");
let deletePostModalConfirmBtn =
  deletePostModal.querySelector(".form__delete-btn");
const deletePostModalCloseBtn =
  deletePostModal.querySelector(".form__close-btn");
const deletePostModalCancelBtn =
  deletePostModal.querySelector(".form__cancel-btn");

const api = new Api({
  baseUrl: "https://around-api.en.tripleten-services.com/v1",
  headers: {
    authorization: "09bcf950-7e2b-4d1e-9780-a6a433549a28",
    "Content-Type": "application/json",
  },
});

enableValidation(config);

function renderLoading(isLoading, loadingElement) {
  if (isLoading === true) {
    const actionText = loadingElement.classList.contains("form__delete-btn")
      ? "Deleting..."
      : "Saving...";
    loadingElement.textContent = actionText;
  }
  if (isLoading === false) {
    const actionText = loadingElement.classList.contains("form__delete-btn")
      ? "Delete"
      : "Save";
    loadingElement.textContent = actionText;
  }
}

editAvatarBtn.addEventListener("click", function (event) {
  openModal(editAvatarModel);
});

editAvatarSmallScreenBtn.addEventListener("click", function (event) {
  openModal(editAvatarModel);
});

avatarCover.addEventListener("click", function (event) {
  openModal(editAvatarModel);
});

editAvatarCloseBtn.addEventListener("click", function (evt) {
  closeModal(editAvatarModel);
});

deletePostModalCloseBtn.addEventListener("click", function (evt) {
  deletePostModalConfirmBtn = clearEventListeners(deletePostModalConfirmBtn);
  closeModal(deletePostModal);
});

previewPostCloseBtn.addEventListener("click", function (evt) {
  closeModal(previewPostModal);
});

const previewPostImage = previewPostModal.querySelector(".preview__image");
const previewPostTitle = previewPostModal.querySelector(".preview__caption");

function handleAvatarSubmit(event) {
  renderLoading(true, editAvatarSubmitBtn);
  event.preventDefault();
  api
    .editUserAvatar(event.target.link.value)
    .then((res) => {
      userAvatar.src = res.avatar;
      closeModal(editAvatarModel);
    })
    .catch((error) => console.error(error))
    .finally(() => {
      renderLoading(false, editAvatarSubmitBtn);
    });
}

editAvatarForm.addEventListener("submit", handleAvatarSubmit);

function setDeleteConfirmation(id, cardElement) {
  const handleDeletePost = (evt) => {
    renderLoading(true, deletePostModalConfirmBtn);
    evt.preventDefault();
    api
      .deleteCard(id)
      .then(() => {
        cardElement.remove();
        console.log("Card Successfully Deleted");
        closeModal(deletePostModal);
      })
      .finally(() => {
        renderLoading(false, deletePostModalConfirmBtn);
      })
      .catch((error) => console.error(error));
    deletePostModalConfirmBtn.removeEventListener("click", handleDeletePost);
  };
  deletePostModalCancelBtn.addEventListener("click", function (evt) {
    evt.preventDefault();
    deletePostModalConfirmBtn.removeEventListener("click", handleDeletePost);
    closeModal(deletePostModal);
  });

  deletePostModalConfirmBtn.addEventListener("click", handleDeletePost);
}

function getCardElement(data) {
  const cardElement = cardTemplate.content
    .querySelector(".card")
    .cloneNode(true);
  const cardTitle = cardElement.querySelector(".card__caption");
  const cardImage = cardElement.querySelector(".card__image");
  cardTitle.textContent = data.name;
  cardImage.setAttribute("src", data.link);
  cardImage.setAttribute("alt", data.name);
  const cardLikeBtn = cardElement.querySelector(".card__like");
  if (data.isLiked === true) {
    cardLikeBtn.classList.add("card__like-clicked");
  }

  cardImage.addEventListener("click", function (evt) {
    previewPostImage.setAttribute("src", data.link);
    previewPostImage.setAttribute("alt", data.name);
    previewPostTitle.textContent = data.name;
    openModal(previewPostModal);
  });

  cardLikeBtn.addEventListener("click", function (evt) {
    const isLiked = evt.target.classList.contains("card__like-clicked")
      ? false
      : true;
    if (isLiked) {
      api
        .addLike(data._id, isLiked)
        .then(() => {
          console.log("Card Successfully Liked");
          evt.target.classList.toggle("card__like-clicked");
        })
        .catch((error) => console.error(error));
    } else {
      api
        .removeLike(data._id)
        .then(() => {
          console.log("Card un-Liked");
          evt.target.classList.toggle("card__like-clicked");
        })
        .catch((error) => console.error(error));
    }
  });

  const cardDeleteBtn = cardElement.querySelector(".card__delete-btn");
  cardDeleteBtn.addEventListener("click", function (evt) {
    openModal(deletePostModal);
    setDeleteConfirmation(data._id, cardElement);
  });
  return cardElement;
}

function handleKeyPress(event) {
  if (event.key === "Escape") {
    const modalElement = document.querySelector(".modal_is-opened");
    deletePostModalConfirmBtn = clearEventListeners(deletePostModalConfirmBtn);
    closeModal(modalElement);
  }
}

function openModal(modal) {
  modal.classList.add("modal_is-opened");
  document.addEventListener("keydown", handleKeyPress);
}

function closeModal(modal) {
  document.removeEventListener("keydown", handleKeyPress);
  modal.classList.remove("modal_is-opened");
}

editProfileBtn.addEventListener("click", function () {
  editProfileName.value = profileCurrentName;
  editProfileDescription.value = profileCurrentDescription;
  resetValidation(editProfileForm);
  openModal(editProfileModal);
});

editProfileCloseBtn.addEventListener("click", function () {
  closeModal(editProfileModal);
});

newPostBtn.addEventListener("click", function () {
  openModal(newPostModal);
});

newPostCloseBtn.addEventListener("click", function () {
  closeModal(newPostModal);
});

const profileModal = document.querySelector(".profile");
const profileName = profileModal.querySelector(".profile__name");
const profileDescription = profileModal.querySelector(".profile__description");
let profileCurrentName = profileName.textContent;
let profileCurrentDescription = profileDescription.textContent;

const editProfileForm = document.forms["edit-profile-form"];
const editProfileName = editProfileForm.querySelector("#name");
const editProfileDescription = editProfileForm.querySelector("#description");

//edit profile form submission handler
function handleProfileFormSubmit(event) {
  event.preventDefault();
  renderLoading(true, editProfileSubmitBtn);
  api
    .editUserInfo({
      name: editProfileName.value,
      about: editProfileDescription.value,
    })
    .then((result) => {
      console.log(result);
      profileCurrentName = result.name;
      profileCurrentDescription = result.about;
      profileName.textContent = profileCurrentName;
      profileDescription.textContent = profileCurrentDescription;
      const inputList = Array.from(
        editProfileForm.querySelectorAll(config.inputSelector)
      );
      toggleButtonState(inputList, editProfileSubmitBtn, config);
      closeModal(editProfileModal);
    })
    .finally(() => {
      renderLoading(false, editProfileSubmitBtn);
    })
    .catch((error) => console.error(error));
}

//event listner for edit profile form
editProfileForm.addEventListener("submit", handleProfileFormSubmit);

const newPostForm = newPostModal.querySelector(".form");
const newPostNameInput = newPostForm.querySelector("#caption");
const newPostImageInput = newPostForm.querySelector("#link");
//new post submission handler
function handleAddCardSubmit(event) {
  renderLoading(true, newPostSubmitBtn);
  event.preventDefault();

  const newCardData = {
    name: newPostNameInput.value,
    link: newPostImageInput.value,
  };

  api
    .createCard(newCardData)
    .then((result) => {
      console.log("New card created");
      console.log(result);
      const newCard = getCardElement(result);
      cardList.prepend(newCard);
      event.target.reset();
      const inputList = Array.from(
        newPostForm.querySelectorAll(config.inputSelector)
      );
      toggleButtonState(inputList, newPostSubmitBtn, config);
      closeModal(newPostModal);
    })
    .finally(() => {
      renderLoading(false, newPostSubmitBtn);
    })
    .catch((error) => console.error(error));
}
//event listener for new post form
newPostForm.addEventListener("submit", handleAddCardSubmit);

//GET USER INFORMATION
const userInfoRequests = api
  .getUserInfo()
  .then((res) => {
    return res;
  })
  .catch((err) => {
    console.error(err);
  });

//GET INITIAL CARDS
const getInitialCardRequest = api
  .getInitialCards()
  .then((result) => {
    return result;
  })
  .catch((err) => {
    console.error(err);
  });

//Promise all on initial load
api
  .loadUserInfo([userInfoRequests, getInitialCardRequest])
  .then((res) => {
    console.log("All requests finished!");
    const [userInfo, initialCards] = res;
    profileCurrentName = userInfo.name;
    profileCurrentDescription = userInfo.about;

    profileName.textContent = profileCurrentName;
    profileDescription.textContent = profileCurrentDescription;

    editProfileName.value = profileCurrentName;
    editProfileDescription.value = profileCurrentDescription;

    console.log(initialCards);
    console.log(userInfo);

    userAvatar.src = userInfo.avatar;

    initialCards.forEach((card) => {
      const newCard = getCardElement(card);
      cardList.prepend(newCard);
    });
  })
  .catch((err) => {
    console.error("One of the requests failed:", err);
  });

//////////////////////////////////
const modalList = document.querySelectorAll(".modal");
modalList.forEach((modalElement) => {
  const modalContainer = modalElement.querySelector(".modal__container");
  modalElement.addEventListener("click", function (event) {
    if (!modalContainer.contains(event.target)) {
      deletePostModalConfirmBtn = clearEventListeners(
        deletePostModalConfirmBtn
      );
      closeModal(modalElement);
    }
  });
});
