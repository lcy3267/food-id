export const API_BASE_URL = "http://localhost:3000/api";

export function request(url, options = {}) {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${API_BASE_URL}${url}`,
      method: options.method || "GET",
      data: options.data,
      header: {
        "Content-Type": "application/json",
        ...(options.header || {})
      },
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data);
          return;
        }
        reject(new Error(res.data?.message || `Request failed: ${res.statusCode}`));
      },
      fail: (error) => {
        reject(error);
      }
    });
  });
}
