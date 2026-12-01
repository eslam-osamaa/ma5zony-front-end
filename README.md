# Ma5zony Front-End

Front-end of Ma5zony (makhzon), an inventory and store management web app. Built as a team project; this is the front-end part.

**Live demo:** https://ma5zoon.vercel.app (needs a login; the data comes from a separate back-end API, so some pages may be empty if the API is offline)

## Stack
- React 18, Vite
- Redux Toolkit, TanStack React Query, Axios
- React Router, Bootstrap 5, PrimeReact
- Chart.js, jsPDF / html2pdf.js for reports

## Run locally
```bash
npm install
npm run dev
```
The API URL is set in `.env` (`VITE_API_URL`).

## Build
```bash
npm run build
```
