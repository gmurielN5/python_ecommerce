import cloudinary.api
import cloudinary.uploader
from cloudinary.exceptions import NotFound
from cloudinary.utils import cloudinary_url
from django.core.files.storage import Storage
from django.utils.deconstruct import deconstructible


@deconstructible
class CloudinaryStorage(Storage):
    """Keeps product images on Cloudinary, configured by CLOUDINARY_URL."""

    folder = 'elem'

    def _public_id(self, name):
        # Cloudinary ids have no extension, so keep it in the id to stop
        # "candle.jpg" and "candle.png" from replacing each other
        return f'{self.folder}/{name.lstrip("/").replace(".", "-")}'

    def _save(self, name, content):
        content.seek(0)
        cloudinary.uploader.upload(
            content, public_id=self._public_id(name), resource_type='image')
        return name

    def exists(self, name):
        try:
            cloudinary.api.resource(self._public_id(name))
        except NotFound:
            return False
        return True

    def delete(self, name):
        cloudinary.uploader.destroy(self._public_id(name), invalidate=True)

    def url(self, name):
        url, _ = cloudinary_url(
            self._public_id(name), secure=True,
            fetch_format='auto', quality='auto')
        return url
