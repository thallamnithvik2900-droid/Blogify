function processUserDataPromise(userId) {
  return fetchUser(userId)
    .then(userData => {
      return processData(userData);
    })
    .then(processedData => {
      return saveReport(processedData, userId);
    })
    .catch(error => {
      // Format error message based on where it failed
      if (error === "User not found.") {
        return Promise.reject(`Error fetching user: ${error}`);
      }

      if (error === "Invalid user data." || error === "No user data provided for processing.") {
        return Promise.reject(`Error processing data: ${error}`);
      }

      return Promise.reject(`Error saving report: ${error}`);
    });
}

module.exports = processUserDataPromise;
