/* eslint-disable camelcase */
/* eslint-disable import/prefer-default-export */


const server_url = process.env.SERVER_URL;

export async function dbRemoveProject(id) {
  const payload = {
    id
  };
  console.log('remove project ' + id);

  try {
    const rawResponse = await fetch(server_url + '/removeProject', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const content = await rawResponse.json();

    console.log(content);
    console.log('end');
  } catch (err) {
    console.log('cannot remove project');
    console.warn(err);
  }
}