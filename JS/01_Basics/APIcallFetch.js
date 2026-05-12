const getUsers = async (url) => {
    const res = await fetch(url)
    const data = await res.json()
    console.log("Users: ", data);
}
let url = 'https://api.github.com/users'
getUsers(url)