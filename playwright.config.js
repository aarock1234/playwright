module.exports = {
  webServer: {
    command: 'node server.js',
    stdout: 'pipe',
    wait: { stdout: /Ready ✓/ },
    timeout: 3000,
  },
};
