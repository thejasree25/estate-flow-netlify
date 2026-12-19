# Estate Flow — Netlify website with OmniDimension voice widget

A responsive static real-estate landing page with sample property cards, client-side filters, a Netlify Forms enquiry form, and OmniDimension voice widget integration.

## Deploy to Netlify

1. Download and unzip this project.
2. Open Netlify and choose **Add new site → Deploy manually**.
3. Drag the extracted folder's contents (the files, not the ZIP) into the Netlify deploy area.
4. Wait for deployment, then open the generated `*.netlify.app` URL.
5. Test the voice assistant after the page has loaded. Allow any browser permissions the assistant requests.

You can also push these files to a GitHub repository and import that repository into Netlify. The publish directory is `.`; no build command is needed.

## Voice assistant integration

`index.html` contains the provided OmniDimension snippet:

```html
<button id="omni-open-widget-btn">Open Widget</button>
<script id="omnidimension-web-widget" async src="https://omnidim.io/web_widget.js?secret_key=beaf74cd0bd7aafcabfeb9d15b970587"></script>
```

The actual trigger button is visually hidden and the three visible “Speak with our AI” buttons click it. This relies on OmniDimension's web widget supporting the documented `omni-open-widget-btn` trigger ID. If the widget provider changes its integration method, use the latest embed snippet from your OmniDimension dashboard.

**Security:** this key is included in browser code and is visible to site visitors. Treat it as a public widget/embed key only if OmniDimension explicitly intends it to be used client-side. If it is a private credential, revoke/rotate it in OmniDimension and use the provider's recommended secure embed method. Do not put private API keys in frontend files.

## Enquiry form

The form uses Netlify Forms (`data-netlify="true"`). After the first successful deploy:
- Open **Netlify → your site → Forms** to confirm form detection.
- Submit a test enquiry on the deployed site.
- If the form is not detected on the first deploy, trigger a new deploy after Netlify has scanned the HTML.
- Configure email notifications in Netlify if you want enquiries sent to an inbox.

The form does not automatically connect to your existing n8n workflow or Google Sheet. That requires a separate webhook integration and should be added using the correct production webhook URL.

## Before publishing to real customers

- Replace the sample property cards, photos, prices, and locations with verified listing data.
- Add your privacy policy and contact details.
- Test the OmniDimension widget on the deployed HTTPS URL, desktop and mobile.
- Confirm whether the widget is configured for browser voice conversations and which permissions it requires.
