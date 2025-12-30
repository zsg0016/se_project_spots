class Api {
  constructor(json) {
    this._baseURL = json.baseUrl;
    this._headers = json.headers;
  }
  //PROMISE ALL
  loadUserInfo(promises) {
    return Promise.all(promises);
  }
  //Request regarding User Info
  getUserInfo() {
    return fetch(this._baseURL + "/users/me", {
      method: "GET",
      headers: this._headers,
    }).then((res) => {
      if (res.ok) {
        return res.json();
      }
      return Promise.reject(`Error: ${res.status}`);
    });
  }
  editUserInfo({ name, about }) {
    console.log("editUserInfo Called");
    return fetch(this._baseURL + "/users/me", {
      method: "PATCH",
      headers: this._headers,
      body: JSON.stringify({
        name: name,
        about: about,
      }),
    }).then((res) => {
      if (res.status) {
        return res.json();
      }
      return Promise.reject(`Error: ${res.status}`);
    });
  }
  editUserAvatar(avatar) {
    return fetch(this._baseURL + "/users/me/avatar", {
      method: "PATCH",
      headers: this._headers,
      body: JSON.stringify({
        avatar: avatar,
      }),
    }).then((res) => {
      if (res.status) {
        return res.json();
      }
      return Promise.reject(`Error: ${res.status}`);
    });
  }
  //Request regarding Cards
  getInitialCards() {
    return fetch(this._baseURL + "/cards", {
      method: "GET",
      headers: this._headers,
    }).then((res) => {
      if (res.ok) {
        return res.json();
      }
      return Promise.reject(`Error: ${res.status}`);
    });
  }
  createCard({ name, link }) {
    console.log(name + " " + link);
    return fetch(this._baseURL + "/cards", {
      method: "POST",
      headers: this._headers,
      body: JSON.stringify({
        name: name,
        link: link,
      }),
    }).then((res) => {
      if (res.ok) {
        return res.json();
      }
      return Promise.reject(`Error: ${res.status}`);
    });
  }
  deleteCard(id) {
    return fetch(this._baseURL + `/cards/${id}`, {
      method: "DELETE",
      headers: this._headers,
    }).then((res) => {
      if (res.ok) {
        return res.json();
      }
      return Promise.reject(`Error: ${res.status}`);
    });
  }
  addLike(id, isLiked) {
    console.log(id);
    return fetch(this._baseURL + `/cards/${id}/likes`, {
      method: "PUT",
      headers: this._headers,
      body: JSON.stringify({
        isLiked: isLiked,
      }),
    }).then((res) => {
      if (res.ok) {
        return res.json();
      }
      return Promise.reject(`Error: ${res.status}`);
    });
  }
  removeLike(id) {
    return fetch(this._baseURL + `/cards/${id}/likes`, {
      method: "DELETE",
      headers: this._headers,
    }).then((res) => {
      if (res.ok) {
        return res.json();
      }
      return Promise.reject(`Error: ${res.status}`);
    });
  }
}

export default Api;
