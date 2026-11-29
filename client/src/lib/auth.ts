// Fake auth so the UI can be built before the backend exists.
// Swap these for real API calls later; the signatures are what the forms expect.

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export type SignupData = {
  name: string
  email: string
  password: string
}

export async function fakeLogin(email: string, password: string) {
  await sleep(1600)
  // Demo hook: any password containing "galat" fails, so the error state can be seen
  if (password.toLowerCase().includes('galat')) {
    throw new Error("Chai's gone cold — wrong password.")
  }
  return { email }
}

export async function fakeSignup(data: SignupData) {
  await sleep(1800)
  return { name: data.name, email: data.email }
}
