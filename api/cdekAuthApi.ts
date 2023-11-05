export default async function () {
    const payload = {
        grant_type: 'client_credentials',
        client_id: 'EMscd6r9JnFiQ3bLoyjJY6eM78JrJceI',
        client_secret: 'PjLZkKBHEiLK3YsjtNrt3TGNG0ahs3kG'
    }
    /* const response = await fetch(
        'https://api.edu.cdek.ru/v2/oauth/token?parameters',
        {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify(payload)
        }
    ) */
    const response = await fetch(
        `https://api.edu.cdek.ru/v2/oauth/token?grant_type=client_credentials&client_id=${payload.client_id}&client_secret=${payload.client_secret}`,
        {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            method: 'POST',
            mode: 'no-cors'
        }
    )
    console.log(response)
}
