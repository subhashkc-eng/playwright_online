import {test as base} from '@playwright/test'
type MyFixtures = {
    helloWorld: any
}
export const test = base.extend<MyFixtures>({
    helloWorld: async ({}, use) => {
        console.log('Hello, World!')
        await use()
        console.log('Good Bye, World!')
    }
})
/*
This is the heart of custom fixtures. this is used to pass the prepared fixture to the test
  // Before use() = Setup
  // After use() = Teardown
*/