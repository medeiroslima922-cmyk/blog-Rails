class ApplicationController < ActionController::Base
  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern

  # Changes to the importmap will invalidate the etag for HTML responses
  stale_when_importmap_changes

  # Após encerrar a sessão, leva o usuário diretamente à página de login.
  def after_sign_out_path_for(_resource_or_scope)
    new_user_session_path
  end
end
