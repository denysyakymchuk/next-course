export async function GET(req) {
    const data = {
        name: 'bob',
        age: 10,
        bio: 'some bio'
    }
    return new Response(JSON.stringify(data));
}

export async function POST(request) {
    return new Response(request.body);
}