export default function (userVerification, licenceDocumentHeader) {
  return {
    licenceDocumentHeaderId: licenceDocumentHeader.id,
    userVerificationId: userVerification.id
  }
}
