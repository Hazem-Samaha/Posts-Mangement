let baseUrl = "https://vica-post-api.vercel.app/api/posts"
const postModal = document.querySelector(".post-modal")
const tableContent = document.getElementById("table-content")
const postForm = document.querySelector(".post-modal form")
const modalTitle = document.querySelector(".post-modal h2")
const nameInput = document.getElementById("nameInput")
const descInput = document.getElementById("descInput")
let currentEditingId = ""

// Toggle Modal
function togglePostModal() {
  postModal.classList.toggle("post-modal-active")
}

/* Page Setup */
document.addEventListener('DOMContentLoaded', function() {
    postForm.addEventListener('submit', handleFormSubmit)
    loadPosts()
})

/* Load Posts */
async function loadPosts() {
    try {
        const response = await fetch(baseUrl)
        const posts = await response.json()
        displayPosts(posts)

    } catch (error) {
      console.log(error)
    }
}

/* Display Posts */
function displayPosts(posts) {
    if (!posts || posts.length === 0) {
        tableContent.innerHTML = `<tr><td style="text-align: center; font-weight: bold;">No posts found</td></tr>`
        return posts
      }

    tableContent.innerHTML = posts.map(post => 
        `<tr>
            <td>${post.id}</td>
            <td>${post.title}</td>
            <td>${post.description}</td>
            <td class="table-actions">
                <button onclick="editPost(${post.id}, '${post.title}','${post.description}')">
                    <img src="./assets/imgs/edit.svg" alt="edit-icon" />
                </button>
                <button class="delete-btn" onclick="deletePost(${post.id})">
                    <img src="./assets/imgs/trash.svg" alt="delete-icon" />
                </button>
            </td>
        </tr>`
    )
}
/* Add Posts */
function togglePostModal() {
    postModal.classList.toggle("post-modal-active")

    if (!currentEditingId) {

        modalTitle.textContent = "Add Post"
        nameInput.value = ""
        descInput.value = ""
    }
}

/* Edit Posts */
function editPost(id, title, description) {
    currentEditingId = id
    modalTitle.textContent = "Edit Post"
    nameInput.value = title
    descInput.value = description
    postModal.classList.add("post-modal-active")  
  }

function closeModal() {
    postModal.classList.remove("post-modal-active")
    currentEditingId = null
    nameInput.value = ""
    descInput.value = ""
}

async function handleFormSubmit(event) {
    event.preventDefault()

    const postData = {
        title: nameInput.value.trim(),
        description: descInput.value.trim()
    }

    try {
        let response
        
        if (currentEditingId) {
            response = await fetch(`${baseUrl}/${currentEditingId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(postData)
            })
        } else {
            response = await fetch(baseUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(postData)
            })
        }
        await loadPosts()
        closeModal()
        
    } catch (error) {
        console.log(error)
    }
}

/* Delete Post */
async function deletePost(id) {
    try {
        const response = await fetch(`${baseUrl}/${id}`, {
            method: 'DELETE'
        })
        
        await loadPosts()
    } catch (error) {
        console.log(error)
    }
}
