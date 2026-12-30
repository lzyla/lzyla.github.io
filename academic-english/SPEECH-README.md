# Azure pronunciation assessment (en-US)
Video Academy v21 uses the existing Debate Access passphrase and same Azure Function App. It adds /api/pronunciation; the old /api/debate route and OpenAI key remain unchanged. No Speech key belongs in GitHub or browser storage.
 
## Deployment (not yet run)
1. Open Azure Cloud Shell with the subscription containing ae-voice-nf2c6uccectve. 
2. Obtain speech-azuredeploy.json and setup-speech.sh from this directory. Run bash setup-speech.sh.
3. Script creates/reuses an F0 SpeechServices resource in the existing app's group and region, adds two application settings and deploys a single function incrementally. It stops on F0 failure; does not switch to S0. Setting app settings restarts the existing app briefly. If region is unavailable, choose an available Speech region manually before proceeding.
4. Test via Video Academy after publishing the frontend. A recording <=30 s with a matching reference text is necessary. A valid Debate Access passphrase is required. No extra API credentials in the client.
 
Prosody is optional and disabled by default because Microsoft lists it as a paid add-on. F0 availability and feature limits must be verified in the subscription; no assumption of a free add-on. Audio and reference text are sent only upon clicking the assessment button and not intentionally retained by application code. The returned model scores are guidance, not objective measurements of a specific person's accent.
 
Docs: https://learn.microsoft.com/en-us/azure/ai-services/speech-service/rest-speech-to-text-short
