// Give target class '/user' and body, if body is an array url will get /arr
const getAny = async (myClass: string) => {
	let url = '/backend' + myClass;
  	const res = await fetch(url);
  	if (!res.ok) {
		console.log(`HTTP ${res.status}`);
		return ;
	}
	const contentType = res.headers.get('content-type');
	if (contentType && contentType.includes('application/json')) return await res.json();
	return await res.text();
	// await is necessary after this
};

export default getAny