require "test_helper"

class TasksControllerTest < ActionDispatch::IntegrationTest
  test "visitante e redirecionado para o login" do
    get root_url

    assert_redirected_to new_user_session_path
  end

  test "pagina de login e exibida" do
    get new_user_session_url

    assert_response :success
    assert_select "h2", "Entre na sua conta"
    assert_select "input[type=email]"
  end

  test "usuario autenticado acessa as tarefas" do
    post user_session_url, params: {
      user: { email: users(:one).email, password: "password123" }
    }

    follow_redirect!
    assert_response :success
    assert_select "h1", "Minha Lista de Tarefas"
  end

  test "usuario pode sair da conta" do
    post user_session_url, params: {
      user: { email: users(:one).email, password: "password123" }
    }

    delete destroy_user_session_url

    assert_redirected_to new_user_session_path
  end
end
