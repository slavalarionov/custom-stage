export default async function () {
    const payload = {}
    /* const response = await fetch('https://api.edu.cdek.ru/v2/calculator/tarifflist', {
    body: 
   }) */
    const response = await fetch('https://api.edu.cdek.ru/v2/location/cities', {
        mode: 'no-cors'
    })
    console.log(response)
}
