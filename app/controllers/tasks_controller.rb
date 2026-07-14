class TasksController < ApplicationController
  # Devise redireciona visitantes não autenticados para /users/sign_in.
  before_action :authenticate_user!

  def index
    @titulo = "Minha Lista de Tarefas"
    @tasks = Task.all

    # Busca tarefas pelo título ou descrição.
    if params[:search].present?
      search_text = "%#{params[:search]}%"
      @tasks = @tasks.where("title LIKE ? OR description LIKE ?", search_text, search_text)
    end

    @task = Task.new
  end

  def create
    @task = Task.new(task_params)

    if @task.save
      redirect_to tasks_path
    else
      @titulo = "Minha Lista de Tarefas"
      @tasks = Task.all
      render :index, status: :unprocessable_entity
    end
  end

  def edit
    @task = Task.find(params[:id])
  end

  def update
    @task = Task.find(params[:id])

    if @task.update(task_params)
      redirect_to tasks_path
    else
      render :edit, status: :unprocessable_entity
    end
  end

  private

  def task_params
    params.require(:task).permit(:title, :description, :priority, :category, :completed)
  end

end
