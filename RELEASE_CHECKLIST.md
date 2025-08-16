# Release & Deployment Checklist

1. **Install dependencies & test locally**
   - `npm install`
   - `npm run dev` and verify UI, upload and parsing flows

2. **Environment variables**
   - (Optional) `NEXT_PUBLIC_API_URL` if hosting APIs separately
   - Set up payment keys (Stripe/Razorpay/PayPal) in production env

3. **Vercel deploy**
   - Connect this repo to Vercel
   - Set build command: `npm run build`
   - Set output directory: (default) Next.js handled
   - Add any required environment variables

4. **Docker deploy (optional)**
   - Build: `docker build -t job-aggregator .`
   - Run: `docker run -p 3000:3000 job-aggregator`

5. **Production considerations**
   - Move parsing to background worker for scale (BullMQ + Redis)
   - Use S3-compatible storage for uploaded resume files with TTL
   - Add virus scanning for uploads (ClamAV)
   - Configure logging & monitoring (Sentry, LogDNA)
   - Configure rate-limits & bot protections
   - Ensure GDPR/Privacy policy and deletion workflows

6. **Release**
   - Tag release: `git tag -a v1.0.0 -m "Initial MVP release"`
   - Create GitHub release and attach build artifacts
